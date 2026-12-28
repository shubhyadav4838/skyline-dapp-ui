import { useCallback, useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import {
  ArrowRight,
  Check,
  CheckCircle2,
  ChevronDown,
  ChevronUp,
  Copy,
  Eye,
  Heart,
  Pause,
  Play,
  Share2,
  ShieldCheck,
  Sparkles,
  Volume2,
  VolumeX,
} from 'lucide-react';
import {
  DarkGlassButton,
  GoldParticleBurst,
  TiltCard,
  VaultMedallion,
} from '../../../components/VaultPrimitives';
import { formatCompactCount } from '../data/mockOffersData';
import type {
  OfferItem,
  OffersMemberProfile,
  ReelItem,
  ReelVisualTheme,
} from '../types';

interface ReelsTabProps {
  reels: ReelItem[];
  offers: OfferItem[];
  member: OffersMemberProfile;
  initialReelId?: string | null;
  claimBurstId?: number;
  onClaimOffer: (offerId: string) => void;
  onOpenLinkedOffer: (offerId: string) => void;
  onNotify: (msg: string) => void;
}

const THEME_STYLES: Record<
  ReelVisualTheme,
  { bg: string; glow: string; ring: string; accent: string }
> = {
  'gold-vault': {
    bg: 'radial-gradient(ellipse 85% 60% at 50% 24%, rgba(245, 185, 66, 0.28) 0%, rgba(14, 27, 52, 0.92) 52%, #030712 100%)',
    glow: 'rgba(245, 185, 66, 0.42)',
    ring: 'rgba(245, 185, 66, 0.36)',
    accent: '#F5B942',
  },
  'sapphire-yield': {
    bg: 'radial-gradient(ellipse 85% 60% at 50% 24%, rgba(0, 123, 255, 0.32) 0%, rgba(12, 26, 52, 0.94) 54%, #030712 100%)',
    glow: 'rgba(56, 212, 255, 0.42)',
    ring: 'rgba(56, 212, 255, 0.36)',
    accent: '#38D4FF',
  },
  'emerald-payout': {
    bg: 'radial-gradient(ellipse 85% 60% at 50% 24%, rgba(16, 185, 129, 0.28) 0%, rgba(9, 24, 42, 0.94) 54%, #030712 100%)',
    glow: 'rgba(16, 185, 129, 0.4)',
    ring: 'rgba(16, 185, 129, 0.36)',
    accent: '#10B981',
  },
  'obsidian-network': {
    bg: 'radial-gradient(ellipse 85% 60% at 50% 22%, rgba(56, 212, 255, 0.24) 0%, rgba(28, 26, 50, 0.92) 52%, #030712 100%)',
    glow: 'rgba(245, 185, 66, 0.34)',
    ring: 'rgba(56, 212, 255, 0.3)',
    accent: '#F5B942',
  },
};

export function ReelsTab({
  reels,
  offers,
  member,
  initialReelId,
  claimBurstId = 0,
  onClaimOffer,
  onOpenLinkedOffer,
  onNotify,
}: ReelsTabProps) {
  const feedRef = useRef<HTMLDivElement | null>(null);
  const cardRefs = useRef<Array<HTMLElement | null>>([]);
  const videoRefs = useRef<Array<HTMLVideoElement | null>>([]);

  const initialIdx = Math.max(
    0,
    initialReelId ? reels.findIndex((r) => r.id === initialReelId) : 0
  );

  const [activeIndex, setActiveIndex] = useState(initialIdx);
  const [muted, setMuted] = useState(true);
  const [paused, setPaused] = useState(false);
  const [tapFeedback, setTapFeedback] = useState<'play' | 'pause' | null>(null);
  const [progressPct, setProgressPct] = useState(0);
  const [videoReady, setVideoReady] = useState<Record<string, boolean>>({});
  const [videoFailed, setVideoFailed] = useState<Record<string, boolean>>({});

  const [likedIds, setLikedIds] = useState<Record<string, boolean>>({});
  const [copiedReelId, setCopiedReelId] = useState<string | null>(null);
  const [shareBonusCounts, setShareBonusCounts] = useState<Record<string, number>>({});

  const activeReel = reels[activeIndex] ?? reels[0];

  const scrollToReel = useCallback(
    (idx: number) => {
      const clamped = Math.max(0, Math.min(reels.length - 1, idx));
      const target = cardRefs.current[clamped];
      if (target) {
        target.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }
      setActiveIndex(clamped);
      setProgressPct(0);
      setPaused(false);
    },
    [reels.length]
  );

  // Jump cleanly if deep-linked from an Offer card
  useEffect(() => {
    if (!initialReelId) return;
    const idx = reels.findIndex((r) => r.id === initialReelId);
    if (idx >= 0) {
      const id = window.setTimeout(() => scrollToReel(idx), 60);
      return () => window.clearTimeout(id);
    }
  }, [initialReelId, reels, scrollToReel]);

  // IntersectionObserver to track active snapped reel & pause off-screen clips
  useEffect(() => {
    const root = feedRef.current;
    if (!root) return;

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting && entry.intersectionRatio >= 0.6) {
            const idx = Number((entry.target as HTMLElement).dataset.reelIndex);
            if (!Number.isNaN(idx)) {
              setActiveIndex((prev) => {
                if (prev !== idx) {
                  setProgressPct(0);
                  setPaused(false);
                }
                return idx;
              });
            }
          }
        }
      },
      { root, threshold: [0.6, 0.85] }
    );

    cardRefs.current.forEach((node) => {
      if (node) observer.observe(node);
    });

    return () => observer.disconnect();
  }, [reels.length]);

  // Sync HTML5 <video> elements with activeIndex / paused / muted
  useEffect(() => {
    videoRefs.current.forEach((vid, idx) => {
      if (!vid) return;
      vid.muted = muted;
      if (idx === activeIndex && !paused) {
        vid.play().catch(() => {
          // Graceful autoplay fallback stays handled by animated institutional canvas
        });
      } else {
        vid.pause();
      }
    });
  }, [activeIndex, paused, muted]);

  // Fallback playback progress ticker when video metadata hasn't synced timeupdate yet
  useEffect(() => {
    if (paused || !activeReel) return;
    const stepMs = 200;
    const stepPct = (stepMs / (activeReel.durationSec * 1000)) * 100;
    const id = window.setInterval(() => {
      const vid = videoRefs.current[activeIndex];
      if (vid && vid.duration && Number.isFinite(vid.duration) && vid.duration > 0) {
        setProgressPct(Math.min(100, (vid.currentTime / vid.duration) * 100));
      } else {
        setProgressPct((prev) => (prev + stepPct >= 100 ? 0 : prev + stepPct));
      }
    }, stepMs);
    return () => window.clearInterval(id);
  }, [paused, activeReel, activeIndex]);

  const handleTogglePlay = () => {
    setPaused((prev) => {
      const next = !prev;
      setTapFeedback(next ? 'pause' : 'play');
      window.setTimeout(() => setTapFeedback(null), 550);
      return next;
    });
  };

  const handleToggleLike = (reelId: string) => {
    setLikedIds((prev) => ({ ...prev, [reelId]: !prev[reelId] }));
  };

  const buildReferralUrl = (slug: string) =>
    `${member.referralBaseUrl}?ref=${member.referralCode}&reel=${slug}`;

  const handleShareReferral = async (reel: ReelItem) => {
    const shareUrl = buildReferralUrl(reel.slug);
    try {
      await navigator.clipboard.writeText(shareUrl);
    } catch {
      // Headless / sandbox fallback
    }
    setCopiedReelId(reel.id);
    setShareBonusCounts((prev) => ({
      ...prev,
      [reel.id]: (prev[reel.id] ?? 0) + 1,
    }));
    onNotify(`Referral link copied with "${reel.promoBadge}" attribution!`);
    window.setTimeout(() => {
      setCopiedReelId((current) => (current === reel.id ? null : current));
    }, 1800);
  };

  const getLinkedOffer = (offerId: string) => offers.find((o) => o.id === offerId);

  return (
    <div className="mx-auto grid w-full min-w-0 max-w-[980px] grid-cols-1 items-start gap-6 lg:grid-cols-[380px_minmax(0,1fr)]">
      {/* Left / Primary Column: True 9:16 Vertical Snap-Scroll Theatre */}
      <div className="mx-auto w-full min-w-0 max-w-[380px]">
        {/* Header Indicator Strip */}
        <div className="mb-2.5 flex flex-wrap items-center justify-between gap-2 px-1">
          <div className="flex items-center gap-2">
            <span className="dot-pulse-gold h-2 w-2 rounded-full bg-[#F5B942]" />
            <span className="font-mono-num text-[10px] font-bold tracking-[0.14em] text-[#F5B942]">
              REEL {activeIndex + 1} / {reels.length}
            </span>
            <span className="rounded-full border border-[#F5B942]/32 bg-[#F5B942]/10 px-2 py-0.5 font-mono-num text-[9px] font-bold text-[#FCD377]">
              {activeReel?.promoBadge}
            </span>
          </div>

          <div className="flex items-center gap-1.5">
            <button
              type="button"
              onClick={() => scrollToReel(activeIndex - 1)}
              disabled={activeIndex === 0}
              aria-label="Previous reel"
              className="btn-vault-darkglass flex h-8 w-8 cursor-pointer items-center justify-center rounded-lg disabled:cursor-not-allowed disabled:opacity-40"
            >
              <ChevronUp className="h-4 w-4" />
            </button>
            <button
              type="button"
              onClick={() => scrollToReel(activeIndex + 1)}
              disabled={activeIndex === reels.length - 1}
              aria-label="Next reel"
              className="btn-vault-darkglass flex h-8 w-8 cursor-pointer items-center justify-center rounded-lg disabled:cursor-not-allowed disabled:opacity-40"
            >
              <ChevronDown className="h-4 w-4" />
            </button>
          </div>
        </div>

        {/* Vertical 9:16 Mandatory Snap-Scroll Viewport */}
        <div
          ref={feedRef}
          aria-label="SKYLINE vertical video reels feed"
          className="no-scrollbar relative h-[calc(100dvh-235px)] min-h-[550px] max-h-[695px] w-full snap-y snap-mandatory overflow-y-auto scroll-smooth rounded-[26px] border border-[#F5B942]/35 bg-[#040A17] shadow-[inset_0_1px_0_rgba(255,255,255,0.22),0_26px_60px_-14px_rgba(0,0,0,0.92),0_20px_54px_-16px_rgba(245,185,66,0.25)] lg:h-[695px]"
        >
          {reels.map((reel, idx) => {
            const theme = THEME_STYLES[reel.visualTheme];
            const isActive = idx === activeIndex;
            const isLiked = !!likedIds[reel.id];
            const isCopied = copiedReelId === reel.id;
            const hasVideoFrame = !!videoReady[reel.id] && !videoFailed[reel.id];
            const displayLikes = reel.likesCount + (isLiked ? 1 : 0);
            const displayShares = reel.sharesCount + (shareBonusCounts[reel.id] ?? 0);
            const linkedOffer = getLinkedOffer(reel.linkedOfferId);
            const isOfferClaimed = linkedOffer?.status === 'claimed';
            const isOfferClaimable =
              linkedOffer?.status === 'active' || linkedOffer?.status === 'expiring';

            return (
              <article
                key={reel.id}
                ref={(el) => {
                  cardRefs.current[idx] = el;
                }}
                data-reel-index={idx}
                onClick={handleTogglePlay}
                className="relative flex h-full w-full shrink-0 snap-start snap-always cursor-pointer flex-col justify-between overflow-hidden bg-[#040A17] select-none"
                style={{ backgroundImage: theme.bg }}
              >
                {/* Institutional Obsidian-Gold Canvas Fallback (visible behind video or on fallback) */}
                <div className="pointer-events-none absolute inset-0 overflow-hidden" aria-hidden="true">
                  <div
                    className="absolute inset-x-[-20%] bottom-[-8%] h-[42%]"
                    style={{
                      backgroundImage:
                        'linear-gradient(to right, rgba(56,212,255,0.1) 1px, transparent 1px), linear-gradient(to bottom, rgba(245,185,66,0.08) 1px, transparent 1px)',
                      backgroundSize: '36px 36px',
                      transform: 'perspective(460px) rotateX(66deg)',
                      maskImage:
                        'linear-gradient(to top, rgba(0,0,0,0.65) 0%, transparent 90%)',
                      WebkitMaskImage:
                        'linear-gradient(to top, rgba(0,0,0,0.65) 0%, transparent 90%)',
                    }}
                  />
                  <motion.div
                    animate={
                      isActive && !paused
                        ? { rotate: 360, scale: [1, 1.03, 1] }
                        : { rotate: 0, scale: 1 }
                    }
                    transition={{
                      rotate: { duration: 28, repeat: Infinity, ease: 'linear' },
                      scale: { duration: 4.5, repeat: Infinity, ease: 'easeInOut' },
                    }}
                    className="absolute top-[22%] left-1/2 h-64 w-64 -translate-x-1/2 rounded-full border border-dashed"
                    style={{ borderColor: theme.ring }}
                  />
                  {isActive && !paused && (
                    <div className="vault-hero-sweep absolute inset-y-0 left-0 w-1/2 opacity-60" />
                  )}
                </div>

                {/* Real Compressed 9:16 Demo MP4 Video Layer */}
                {!videoFailed[reel.id] && (
                  <video
                    ref={(el) => {
                      videoRefs.current[idx] = el;
                    }}
                    src={reel.videoUrl}
                    autoPlay={isActive}
                    playsInline
                    loop
                    muted={muted}
                    preload={isActive ? 'auto' : 'metadata'}
                    onLoadedData={() =>
                      setVideoReady((prev) => (prev[reel.id] ? prev : { ...prev, [reel.id]: true }))
                    }
                    onCanPlay={() =>
                      setVideoReady((prev) => (prev[reel.id] ? prev : { ...prev, [reel.id]: true }))
                    }
                    onError={() =>
                      setVideoFailed((prev) => ({ ...prev, [reel.id]: true }))
                    }
                    className={`pointer-events-none absolute inset-0 h-full w-full object-cover transition-opacity duration-300 ${
                      hasVideoFrame ? 'opacity-95' : 'opacity-0'
                    }`}
                  />
                )}

                {/* Subtle Luxury Tint Scrim Over Live Video so Overlays Pop */}
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0 bg-gradient-to-b from-[#030712]/72 via-transparent to-[#030712]/90"
                />

                {/* Particle Celebration on Direct In-Stream Claim */}
                {isActive && <GoldParticleBurst burstId={claimBurstId} />}

                {/* Top ~14% Safe Zone: Story Progress + Verified Badge + Isolated Speaker/Pause Pills */}
                <div className="relative z-20 px-3.5 pt-3 pb-4">
                  <div className="mb-3 flex gap-1.5" aria-hidden="true">
                    {reels.map((item, segIdx) => {
                      const fill =
                        segIdx < activeIndex
                          ? 100
                          : segIdx === activeIndex
                            ? progressPct
                            : 0;
                      return (
                        <div
                          key={item.id}
                          className="h-1 flex-1 overflow-hidden rounded-full bg-white/22 backdrop-blur-sm"
                        >
                          <div
                            className="h-full rounded-full bg-gradient-to-r from-[#38D4FF] to-[#F5B942] transition-[width] duration-200"
                            style={{ width: `${fill}%` }}
                          />
                        </div>
                      );
                    })}
                  </div>

                  <div className="flex items-center justify-between gap-2">
                    <span className="inline-flex items-center gap-1.5 rounded-full border border-[#F5B942]/45 bg-[#061022]/82 px-2.5 py-1 font-mono-num text-[10px] font-bold tracking-[0.1em] text-[#FCD377] backdrop-blur-md">
                      <ShieldCheck className="h-3 w-3 text-[#38D4FF]" />
                      {reel.badge}
                    </span>

                    {/* Isolated Speaker Mute/Unmute & Play/Pause Controls */}
                    <div
                      className="flex items-center gap-1.5"
                      onClick={(e) => e.stopPropagation()}
                    >
                      <button
                        type="button"
                        onClick={handleTogglePlay}
                        aria-label={paused ? 'Play reel' : 'Pause reel'}
                        className="flex h-9 w-9 cursor-pointer items-center justify-center rounded-full border border-white/22 bg-[#061022]/82 text-slate-100 backdrop-blur-md transition hover:border-[#F5B942]/65 hover:text-[#F5B942]"
                      >
                        {paused ? (
                          <Play className="h-3.5 w-3.5 translate-x-[1px]" />
                        ) : (
                          <Pause className="h-3.5 w-3.5" />
                        )}
                      </button>

                      <button
                        type="button"
                        onClick={() => setMuted((m) => !m)}
                        aria-label={muted ? 'Unmute reel audio' : 'Mute reel audio'}
                        className={`inline-flex h-9 cursor-pointer items-center gap-1.5 rounded-full border px-2.5 text-[10px] font-bold backdrop-blur-md transition ${
                          muted
                            ? 'border-white/22 bg-[#061022]/82 text-slate-200 hover:border-[#F5B942]/65 hover:text-white'
                            : 'border-[#F5B942]/65 bg-[#F5B942]/22 text-[#FCD377]'
                        }`}
                      >
                        {muted ? (
                          <>
                            <VolumeX className="h-3.5 w-3.5" />
                            <span className="font-mono-num">MUTED</span>
                          </>
                        ) : (
                          <>
                            <Volume2 className="h-3.5 w-3.5" />
                            <span className="font-mono-num">SOUND ON</span>
                          </>
                        )}
                      </button>
                    </div>
                  </div>
                </div>

                {/* Center Tap Safe Zone (Fallback Metric Badge when Video Buffers + Pause Indicator) */}
                <div className="relative z-10 flex flex-1 flex-col items-center justify-center pl-4 pr-16 pb-6 text-center">
                  {!hasVideoFrame && (
                    <div className="space-y-2 rounded-2xl border border-white/12 bg-[#061022]/75 px-5 py-4 backdrop-blur-md">
                      <VaultMedallion size="md" className="mx-auto rounded-xl">
                        <Sparkles className="h-4 w-4 text-[#F5B942]" />
                      </VaultMedallion>
                      <p
                        className="font-mono-num text-3xl font-extrabold tracking-tight text-white"
                        style={{ textShadow: `0 0 24px ${theme.glow}` }}
                      >
                        {reel.heroMetricLabel}
                      </p>
                      <p className="font-mono-num text-[10px] font-bold tracking-[0.12em] text-[#F5B942]">
                        {reel.heroMetricSub}
                      </p>
                    </div>
                  )}

                  {/* Persistent Subtle Pause Indicator or Tap Feedback Glyph */}
                  <AnimatePresence>
                    {isActive && (paused || tapFeedback) && (
                      <motion.div
                        key={paused ? 'paused-badge' : tapFeedback}
                        initial={{ opacity: 0, scale: 0.8 }}
                        animate={{ opacity: 1, scale: 1 }}
                        exit={{ opacity: 0, scale: 1.15 }}
                        transition={{ duration: 0.2 }}
                        className="pointer-events-none flex h-16 w-16 items-center justify-center rounded-full border border-[#F5B942]/60 bg-[#061022]/85 text-[#F5B942] shadow-[0_0_32px_rgba(245,185,66,0.42)] backdrop-blur-md"
                      >
                        {paused || tapFeedback === 'pause' ? (
                          <Play className="h-7 w-7 translate-x-[2px]" />
                        ) : (
                          <Pause className="h-7 w-7" />
                        )}
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>

                {/* Right Edge Translucent Thumb-Zone Interaction Rail */}
                <div
                  onClick={(e) => e.stopPropagation()}
                  className="absolute right-3 bottom-[164px] z-30 flex flex-col items-center gap-3"
                >
                  {/* 1. Like */}
                  <div className="flex flex-col items-center gap-1">
                    <motion.button
                      type="button"
                      whileTap={{ scale: 0.85 }}
                      onClick={() => handleToggleLike(reel.id)}
                      aria-label={isLiked ? 'Unlike reel' : 'Like reel'}
                      aria-pressed={isLiked}
                      className={`flex h-11 w-11 cursor-pointer items-center justify-center rounded-full border backdrop-blur-md transition ${
                        isLiked
                          ? 'border-[#F43F5E]/70 bg-[#F43F5E]/24 text-[#FB7185] shadow-[0_0_20px_rgba(244,63,94,0.45)]'
                          : 'border-white/22 bg-[#061022]/80 text-white hover:border-[#F5B942]/60'
                      }`}
                    >
                      <Heart
                        className={`h-5 w-5 transition ${
                          isLiked ? 'fill-[#F43F5E] text-[#F43F5E]' : ''
                        }`}
                      />
                    </motion.button>
                    <span className="font-mono-num text-[10px] font-bold text-slate-100 drop-shadow">
                      {formatCompactCount(displayLikes)}
                    </span>
                  </div>

                  {/* 2. Views */}
                  <div className="flex flex-col items-center gap-1">
                    <div
                      aria-label={`${reel.viewsCount} views`}
                      className="flex h-11 w-11 items-center justify-center rounded-full border border-white/18 bg-[#061022]/78 text-[#38D4FF] backdrop-blur-md"
                    >
                      <Eye className="h-4 w-4" />
                    </div>
                    <span className="font-mono-num text-[10px] font-bold text-slate-100 drop-shadow">
                      {formatCompactCount(reel.viewsCount)}
                    </span>
                  </div>

                  {/* 3. Share + Copy My Referral Link (Emerald Copied! Morph) */}
                  <div className="flex flex-col items-center gap-1">
                    <motion.button
                      type="button"
                      whileTap={{ scale: 0.9 }}
                      onClick={() => handleShareReferral(reel)}
                      aria-label={`Share and copy my referral link for ${reel.title}`}
                      className={`flex h-11 w-11 cursor-pointer items-center justify-center rounded-full border backdrop-blur-md transition ${
                        isCopied
                          ? 'border-[#10B981]/85 bg-[#10B981]/28 text-[#10B981] shadow-[0_0_22px_rgba(16,185,129,0.58)]'
                          : 'border-[#F5B942]/65 bg-[#F5B942]/22 text-[#FCD377] shadow-[0_0_20px_-4px_rgba(245,185,66,0.48)] hover:bg-[#F5B942]/32'
                      }`}
                    >
                      <AnimatePresence mode="wait" initial={false}>
                        {isCopied ? (
                          <motion.span
                            key="check"
                            initial={{ scale: 0.6, opacity: 0 }}
                            animate={{ scale: 1, opacity: 1 }}
                            exit={{ scale: 0.6, opacity: 0 }}
                            transition={{ duration: 0.16 }}
                          >
                            <Check className="h-5 w-5" />
                          </motion.span>
                        ) : (
                          <motion.span
                            key="share"
                            initial={{ scale: 0.6, opacity: 0 }}
                            animate={{ scale: 1, opacity: 1 }}
                            exit={{ scale: 0.6, opacity: 0 }}
                            transition={{ duration: 0.16 }}
                          >
                            <Share2 className="h-4 w-4" />
                          </motion.span>
                        )}
                      </AnimatePresence>
                    </motion.button>
                    <span
                      className={`font-mono-num text-[10px] font-bold drop-shadow ${
                        isCopied ? 'text-[#10B981]' : 'text-[#FCD377]'
                      }`}
                    >
                      {isCopied ? 'Copied!' : formatCompactCount(displayShares)}
                    </span>
                  </div>
                </div>

                {/* Bottom Glassmorphic Overlay: Title + Campaign + Golden "Claim Attached Offer" CTA */}
                <div
                  onClick={(e) => e.stopPropagation()}
                  className="relative z-20 px-3.5 pt-8 pb-3.5"
                >
                  {/* Video Title & Creator Handle (pr-16 clears the Right Rail cleanly) */}
                  <div className="pr-16">
                    <div className="flex flex-wrap items-center gap-1.5">
                      <span className="font-mono-num text-xs font-bold text-white drop-shadow">
                        {reel.creatorHandle}
                      </span>
                      <CheckCircle2 className="h-3.5 w-3.5 text-[#38D4FF]" />
                      <span className="rounded-full border border-[#F5B942]/45 bg-[#F5B942]/18 px-2 py-0.5 font-mono-num text-[9px] font-bold text-[#FCD377]">
                        {reel.promoBadge}
                      </span>
                    </div>
                    <h3 className="mt-1 text-sm font-bold leading-snug text-white drop-shadow">
                      {reel.title}
                    </h3>
                    <p className="mt-0.5 line-clamp-2 text-[11px] leading-relaxed text-slate-200">
                      {reel.caption}
                    </p>
                  </div>

                  {/* Direct Golden "Claim Attached Offer" Glass Card */}
                  <div className="mt-3 flex items-center justify-between gap-2.5 rounded-2xl border border-[#F5B942]/48 bg-[#071326]/88 p-2.5 shadow-[inset_0_1px_0_rgba(255,240,195,0.22),0_12px_28px_-8px_rgba(0,0,0,0.88)] backdrop-blur-xl">
                    <div className="flex min-w-0 items-center gap-2.5">
                      <VaultMedallion size="sm" className="shrink-0">
                        <Sparkles className="h-3.5 w-3.5 text-[#F5B942]" />
                      </VaultMedallion>
                      <div className="min-w-0">
                        <p className="truncate text-xs font-bold text-white">
                          {reel.linkedOfferTitle}
                        </p>
                        <p className="font-mono-num text-[10px] font-bold text-[#10B981]">
                          {isOfferClaimed
                            ? 'Offer Claimed ✓'
                            : isOfferClaimable
                              ? `${reel.linkedOfferReward} • Ready`
                              : `${reel.linkedOfferReward} • Tier In Progress`}
                        </p>
                      </div>
                    </div>

                    {isOfferClaimed ? (
                      <button
                        type="button"
                        onClick={() => onOpenLinkedOffer(reel.linkedOfferId)}
                        className="inline-flex min-h-[38px] shrink-0 cursor-pointer items-center gap-1 rounded-xl border border-[#10B981]/50 bg-[#10B981]/18 px-3 py-1.5 text-[11px] font-bold text-[#10B981] transition hover:bg-[#10B981]/28"
                      >
                        <CheckCircle2 className="h-3.5 w-3.5" />
                        <span>Claimed</span>
                      </button>
                    ) : isOfferClaimable ? (
                      <button
                        type="button"
                        onClick={() => onClaimOffer(reel.linkedOfferId)}
                        className="btn-vault-gold inline-flex min-h-[38px] shrink-0 cursor-pointer items-center gap-1.5 rounded-xl px-3 py-1.5 text-[11px] font-bold"
                      >
                        <Sparkles className="h-3.5 w-3.5" />
                        <span>Claim Attached Offer</span>
                      </button>
                    ) : (
                      <button
                        type="button"
                        onClick={() => onOpenLinkedOffer(reel.linkedOfferId)}
                        className="btn-vault-gold inline-flex min-h-[38px] shrink-0 cursor-pointer items-center gap-1 rounded-xl px-3 py-1.5 text-[11px] font-bold"
                      >
                        <span>View Offer</span>
                        <ArrowRight className="h-3 w-3" />
                      </button>
                    )}
                  </div>
                </div>
              </article>
            );
          })}
        </div>

        <p className="mt-2.5 text-center font-mono-num text-[10px] tracking-[0.08em] text-slate-500">
          SCROLL OR SWIPE VERTICALLY • AUTO-PLAYS ON VIEW
        </p>
      </div>

      {/* Right Column (Desktop Companion Briefing & Referral Share Panel) */}
      <aside className="hidden min-w-0 flex-col gap-4 lg:flex">
        <TiltCard variant="gold" enableTilt={false} className="min-w-0 p-5">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <p className="vault-gold-title">NOW PLAYING BRIEFING</p>
            <span className="shrink-0 rounded-full border border-[#F5B942]/45 bg-[#F5B942]/14 px-2.5 py-0.5 font-mono-num text-[10px] font-bold text-[#FCD377]">
              {activeReel.promoBadge}
            </span>
          </div>

          <h2 className="mt-3 text-xl font-bold tracking-tight text-white">
            {activeReel.title}
          </h2>
          <p className="mt-1.5 text-xs leading-relaxed text-slate-300">
            {activeReel.caption}
          </p>

          {/* Direct Referral Attribution Box */}
          <div className="mt-4 min-w-0 overflow-hidden rounded-xl border border-[#F5B942]/28 bg-[#060E1F]/85 p-3.5">
            <p className="font-mono-num text-[10px] font-bold tracking-[0.12em] text-[#F5B942]">
              SHARE + COPY MY REFERRAL LINK
            </p>
            <p className="mt-1.5 w-full truncate font-mono-num text-xs text-slate-300">
              {buildReferralUrl(activeReel.slug)}
            </p>
            <div className="mt-3 flex flex-wrap items-center gap-2">
              <button
                type="button"
                onClick={() => handleShareReferral(activeReel)}
                className={`inline-flex min-h-[38px] cursor-pointer items-center gap-2 rounded-xl border px-3.5 py-2 text-xs font-bold transition ${
                  copiedReelId === activeReel.id
                    ? 'border-[#10B981]/65 bg-[#10B981]/18 text-[#10B981]'
                    : 'btn-vault-gold'
                }`}
              >
                {copiedReelId === activeReel.id ? (
                  <>
                    <Check className="h-3.5 w-3.5" />
                    <span>Copied!</span>
                  </>
                ) : (
                  <>
                    <Copy className="h-3.5 w-3.5" />
                    <span>Share + Copy My Referral Link</span>
                  </>
                )}
              </button>

              <DarkGlassButton
                size="sm"
                onClick={() => onOpenLinkedOffer(activeReel.linkedOfferId)}
              >
                <span>Open in Offers Tab</span>
                <ArrowRight className="h-3.5 w-3.5 text-[#F5B942]" />
              </DarkGlassButton>
            </div>
          </div>
        </TiltCard>

        {/* Up Next Reel Playlist */}
        <TiltCard variant="sapphire" enableTilt={false} className="min-w-0 p-5">
          <div className="flex items-center justify-between">
            <p className="vault-gold-title">BRIEFING QUEUE</p>
            <span className="font-mono-num text-[10px] text-slate-400">
              {reels.length} REELS
            </span>
          </div>

          <div className="mt-3 space-y-2">
            {reels.map((item, idx) => {
              const selected = idx === activeIndex;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => scrollToReel(idx)}
                  className={`flex w-full cursor-pointer items-center justify-between gap-3 rounded-xl border px-3 py-2.5 text-left transition ${
                    selected
                      ? 'border-[#F5B942]/48 bg-[#F5B942]/12 text-white'
                      : 'border-slate-800/80 bg-[#060E1F]/70 text-slate-300 hover:border-slate-600/80 hover:text-white'
                  }`}
                >
                  <div className="min-w-0 flex-1">
                    <div className="flex items-center gap-2">
                      <span className="font-mono-num text-[10px] font-bold text-[#F5B942]">
                        0{idx + 1}
                      </span>
                      <span className="truncate text-xs font-semibold">{item.title}</span>
                    </div>
                    <p className="mt-0.5 font-mono-num text-[10px] text-slate-400">
                      {item.linkedOfferReward} • {formatCompactCount(item.viewsCount)} views
                    </p>
                  </div>

                  {selected && (
                    <span className="inline-flex shrink-0 items-center gap-1 rounded-full border border-[#10B981]/40 bg-[#10B981]/12 px-2 py-0.5 font-mono-num text-[9px] font-bold text-[#10B981]">
                      PLAYING
                    </span>
                  )}
                </button>
              );
            })}
          </div>
        </TiltCard>
      </aside>
    </div>
  );
}
