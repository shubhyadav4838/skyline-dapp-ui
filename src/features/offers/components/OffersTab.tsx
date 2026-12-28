import { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import {
  ArrowRight,
  CheckCircle2,
  ChevronDown,
  Clock,
  Crown,
  Film,
  Flame,
  ShieldCheck,
  Sparkles,
  Users,
} from 'lucide-react';
import { formatUsd } from '../../../data/dashboardMock';
import {
  DarkGlassButton,
  GoldParticleBurst,
  GoldVaultButton,
  OdometerNumber,
  SegmentedEnergyBar,
  TiltCard,
  VaultMedallion,
} from '../../../components/VaultPrimitives';
import { formatOfferCountdown } from '../data/mockOffersData';
import type {
  CarouselBannerItem,
  OfferFilterKey,
  OfferIconKey,
  OfferItem,
  OfferStatus,
} from '../types';
import { CarouselBanner } from './CarouselBanner';

interface OffersTabProps {
  offers: OfferItem[];
  banners: CarouselBannerItem[];
  highlightedOfferId: string | null;
  claimBurstId: number;
  claimTickKey: number;
  onClaimOffer: (offerId: string) => void;
  onWatchReel: (reelId: string) => void;
  onBoostAction: (offer: OfferItem) => void;
  onFocusOffer?: (offerId: string) => void;
}

const FILTER_TABS: Array<{ key: OfferFilterKey; label: string }> = [
  { key: 'all', label: 'All Campaigns' },
  { key: 'ready', label: 'Ready to Claim' },
  { key: 'in_progress', label: 'In Progress' },
  { key: 'claimed', label: 'Claimed' },
];

function OfferIcon({
  iconKey,
  className = 'h-4 w-4 text-[#F5B942]',
}: {
  iconKey: OfferIconKey;
  className?: string;
}) {
  if (iconKey === 'crown') return <Crown className={className} />;
  if (iconKey === 'users') return <Users className={className} />;
  if (iconKey === 'flame') return <Flame className={className} />;
  return <Sparkles className={className} />;
}

function StatusPill({ status }: { status: OfferStatus }) {
  if (status === 'claimed') {
    return (
      <span className="inline-flex items-center gap-1.5 rounded-full border border-[#10B981]/45 bg-[#10B981]/14 px-2.5 py-1 font-mono-num text-[10px] font-bold tracking-[0.08em] text-[#10B981]">
        <CheckCircle2 className="h-3 w-3" />
        CLAIMED
      </span>
    );
  }
  if (status === 'expiring') {
    return (
      <span className="inline-flex items-center gap-1.5 rounded-full border border-[#F5B942]/50 bg-[#F5B942]/16 px-2.5 py-1 font-mono-num text-[10px] font-bold tracking-[0.08em] text-[#FCD377]">
        <span className="dot-pulse-gold h-1.5 w-1.5 rounded-full bg-[#F5B942]" />
        EXPIRING SOON
      </span>
    );
  }
  if (status === 'active') {
    return (
      <span className="inline-flex items-center gap-1.5 rounded-full border border-[#10B981]/45 bg-[#10B981]/14 px-2.5 py-1 font-mono-num text-[10px] font-bold tracking-[0.08em] text-[#10B981]">
        <span className="h-1.5 w-1.5 rounded-full bg-[#10B981] shadow-[0_0_8px_#10B981]" />
        ACTIVE • READY
      </span>
    );
  }
  return (
    <span className="inline-flex items-center gap-1.5 rounded-full border border-[#38D4FF]/38 bg-[#38D4FF]/10 px-2.5 py-1 font-mono-num text-[10px] font-bold tracking-[0.08em] text-[#38D4FF]">
      <span className="dot-pulse-cyan h-1.5 w-1.5 rounded-full bg-[#38D4FF]" />
      IN PROGRESS
    </span>
  );
}

function formatProgressBound(value: number, unit: OfferItem['progressUnit']): string {
  if (unit === 'usd') return formatUsd(value, 0);
  if (unit === 'referrals') return `${value} Directs`;
  return `${value} Days`;
}

export function OffersTab({
  offers,
  banners,
  highlightedOfferId,
  claimBurstId,
  claimTickKey,
  onClaimOffer,
  onWatchReel,
  onBoostAction,
  onFocusOffer,
}: OffersTabProps) {
  const [filter, setFilter] = useState<OfferFilterKey>('all');
  const [expandedRules, setExpandedRules] = useState<Record<string, boolean>>({});

  const toggleRules = (id: string) => {
    setExpandedRules((prev) => ({ ...prev, [id]: !prev[id] }));
  };

  const readyToClaimUsd = offers
    .filter((o) => o.status === 'active' || o.status === 'expiring')
    .reduce((acc, o) => acc + o.rewardUsd, 0);

  const claimedTotalUsd = offers
    .filter((o) => o.status === 'claimed')
    .reduce((acc, o) => acc + o.rewardUsd, 0);

  const liveCampaignsCount = offers.filter((o) => o.status !== 'claimed').length;

  const matchesFilter = (offer: OfferItem) => {
    if (filter === 'all') return true;
    if (filter === 'ready') return offer.status === 'active' || offer.status === 'expiring';
    if (filter === 'in_progress') return offer.status === 'in_progress';
    return offer.status === 'claimed';
  };

  const counts: Record<OfferFilterKey, number> = {
    all: offers.length,
    ready: offers.filter((o) => o.status === 'active' || o.status === 'expiring').length,
    in_progress: offers.filter((o) => o.status === 'in_progress').length,
    claimed: offers.filter((o) => o.status === 'claimed').length,
  };

  const filteredOffers = offers.filter(matchesFilter);

  return (
    <div className="space-y-5 sm:space-y-6">
      {/* Top 3D Widescreen Promotional Carousel */}
      <CarouselBanner
        variant="hero"
        banners={banners}
        offers={offers}
        onClaimOffer={onClaimOffer}
        onOpenOffers={(_tab, offerId) => {
          if (offerId) onFocusOffer?.(offerId);
        }}
      />

      {/* Live Odometer Summary Strip with Prism Burst Celebration */}
      <section className="relative grid grid-cols-2 gap-3 sm:grid-cols-3 sm:gap-4">
        <TiltCard variant="gold" enableTilt={false} className="relative p-4 sm:p-5">
          <GoldParticleBurst burstId={claimBurstId} />
          <p className="vault-gold-title text-[10px]">READY TO CLAIM</p>
          <div className="mt-2">
            <OdometerNumber
              value={readyToClaimUsd}
              tickKey={claimTickKey}
              pulseTone="gold"
              className="text-2xl font-bold tracking-tight text-white sm:text-3xl"
            />
          </div>
          <p className="mt-1.5 text-[11px] text-slate-400">
            {counts.ready > 0
              ? `${counts.ready} verified campaign${counts.ready > 1 ? 's' : ''} unlocked`
              : 'All eligible bonuses claimed'}
          </p>
        </TiltCard>

        <TiltCard variant="sapphire" enableTilt={false} className="relative p-4 sm:p-5">
          {claimBurstId > 0 && (
            <motion.div
              key={`prism-${claimBurstId}`}
              initial={{ opacity: 0.7, scale: 0.98 }}
              animate={{ opacity: 0, scale: 1.03 }}
              transition={{ duration: 0.7 }}
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 rounded-2xl border border-[#F5B942]/70 shadow-[0_0_28px_rgba(245,185,66,0.4)]"
            />
          )}
          <p className="vault-gold-title text-[10px]">CLAIMED THIS CYCLE</p>
          <div className="mt-2">
            <OdometerNumber
              value={claimedTotalUsd}
              tickKey={claimTickKey}
              pulseTone="emerald"
              className="text-2xl font-bold tracking-tight text-white sm:text-3xl"
            />
          </div>
          <p className="mt-1.5 text-[11px] text-[#10B981]">
            Credited straight to Main Wallet
          </p>
        </TiltCard>

        <TiltCard
          variant="sapphire"
          enableTilt={false}
          className="col-span-2 p-4 sm:col-span-1 sm:p-5"
        >
          <div className="flex items-center justify-between gap-2">
            <p className="vault-gold-title text-[10px]">LIVE CAMPAIGNS</p>
            <span className="inline-flex items-center gap-1 rounded-full border border-[#38D4FF]/30 bg-[#38D4FF]/10 px-2 py-0.5 font-mono-num text-[9px] font-semibold text-[#38D4FF]">
              EPOCH 48
            </span>
          </div>
          <div className="mt-2 flex items-baseline gap-2">
            <span className="font-mono-num text-2xl font-bold text-white sm:text-3xl">
              {liveCampaignsCount}
            </span>
            <span className="text-xs text-slate-400">active privileges</span>
          </div>
          <p className="mt-1.5 flex items-center gap-1.5 font-mono-num text-[11px] text-slate-400">
            <ShieldCheck className="h-3.5 w-3.5 shrink-0 text-[#38D4FF]" />
            <span>On-chain snapshot protected</span>
          </p>
        </TiltCard>
      </section>

      {/* Filter Pills Row */}
      <section className="flex flex-wrap items-center justify-between gap-3">
        <div
          className="flex flex-wrap items-center gap-2"
          role="tablist"
          aria-label="Filter campaigns by status"
        >
          {FILTER_TABS.map((tab) => {
            const active = filter === tab.key;
            return (
              <button
                key={tab.key}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => setFilter(tab.key)}
                className={`inline-flex min-h-[38px] cursor-pointer items-center gap-2 rounded-full border px-3.5 py-1.5 text-xs font-semibold transition ${
                  active
                    ? 'border-[#F5B942]/55 bg-[#F5B942]/16 text-[#FCD377] shadow-[0_0_20px_-6px_rgba(245,185,66,0.45)]'
                    : 'border-slate-700/75 bg-[#081326]/80 text-slate-400 hover:border-slate-500/80 hover:text-slate-100'
                }`}
              >
                <span>{tab.label}</span>
                <span
                  className={`rounded-full px-1.5 py-0.5 font-mono-num text-[10px] ${
                    active
                      ? 'bg-[#F5B942]/25 text-[#FCD377]'
                      : 'bg-slate-800/90 text-slate-400'
                  }`}
                >
                  {counts[tab.key]}
                </span>
              </button>
            );
          })}
        </div>

        <p className="font-mono-num text-[11px] text-slate-400">
          Transparent snapshot rules on every campaign
        </p>
      </section>

      {/* High-Stakes 3D Glass Offers Grid */}
      {filteredOffers.length > 0 ? (
        <section className="grid grid-cols-1 gap-5 lg:grid-cols-2">
          {filteredOffers.map((offer) => {
            const pct = Math.min(100, (offer.progressCurrent / offer.progressTarget) * 100);
            const isClaimable = offer.status === 'active' || offer.status === 'expiring';
            const isHighlighted = highlightedOfferId === offer.id;
            const rulesOpen = !!expandedRules[offer.id];

            return (
              <div key={offer.id} id={offer.id} className="relative">
                <TiltCard
                  variant={isClaimable ? 'gold' : 'sapphire'}
                  heroSweep={offer.featured}
                  className={`flex h-full flex-col justify-between p-5 transition-all ${
                    isHighlighted
                      ? 'ring-2 ring-[#F5B942] ring-offset-2 ring-offset-[#030712]'
                      : ''
                  }`}
                >
                  <div>
                    {/* Top Row with Floating Gold Multiplier Badge + Status */}
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <div className="flex flex-wrap items-center gap-2">
                        <VaultMedallion size="sm">
                          <OfferIcon
                            iconKey={offer.iconKey}
                            className="h-3.5 w-3.5 text-[#F5B942]"
                          />
                        </VaultMedallion>
                        <p className="vault-gold-title text-[10px]">{offer.category}</p>
                      </div>
                      <StatusPill status={offer.status} />
                    </div>

                    {/* Floating Brushed-Gold Promo Pill */}
                    <div className="mt-3 flex flex-wrap items-center gap-2">
                      <span className="inline-flex items-center gap-1 rounded-full border border-[#F5B942]/55 bg-[#F5B942]/16 px-2.5 py-0.5 font-mono-num text-[10px] font-extrabold tracking-[0.08em] text-[#FCD377]">
                        <Sparkles className="h-2.5 w-2.5 text-[#F5B942]" />
                        {offer.promoBadge}
                      </span>
                      <span className="font-mono-num text-[10px] text-slate-400">
                        {offer.claimedPercent}% pool claimed
                      </span>
                    </div>

                    {/* Title & Description */}
                    <h3 className="mt-2.5 text-lg font-bold tracking-tight text-white">
                      {offer.title}
                    </h3>
                    <p className="mt-1 text-xs leading-relaxed text-slate-300">
                      {offer.subtitle}
                    </p>

                    {/* Reward & Countdown Row */}
                    <div className="mt-4 flex flex-wrap items-center justify-between gap-2.5 rounded-xl border border-slate-800/85 bg-[#060E1F]/80 px-3.5 py-2.5">
                      <div>
                        <p className="font-mono-num text-[9px] tracking-[0.12em] text-slate-400">
                          BONUS PAYOUT
                        </p>
                        <p className="font-mono-num text-base font-extrabold text-[#F5B942]">
                          {offer.rewardLabel}
                        </p>
                      </div>

                      <div className="text-right">
                        <p className="font-mono-num text-[9px] tracking-[0.12em] text-slate-400">
                          {offer.status === 'claimed' ? 'SETTLED ON' : 'EXPIRES IN'}
                        </p>
                        <p className="mt-0.5 inline-flex items-center gap-1 font-mono-num text-xs font-semibold text-slate-200">
                          <Clock className="h-3 w-3 text-[#F5B942]" />
                          <span>
                            {offer.status === 'claimed'
                              ? offer.claimedAt ?? 'Verified'
                              : formatOfferCountdown(offer.expiresInSeconds)}
                          </span>
                        </p>
                      </div>
                    </div>

                    {/* Tiered Progress Meter */}
                    <div className="mt-4">
                      <SegmentedEnergyBar
                        label={offer.tierLabel}
                        currentText={formatProgressBound(
                          offer.progressCurrent,
                          offer.progressUnit
                        )}
                        targetText={formatProgressBound(
                          offer.progressTarget,
                          offer.progressUnit
                        )}
                        percent={pct}
                        tone={
                          offer.status === 'claimed'
                            ? 'emerald'
                            : isClaimable
                              ? 'gold'
                              : 'sapphire'
                        }
                        segments={14}
                      />
                      <p className="mt-1.5 font-mono-num text-[11px] text-slate-400">
                        {offer.progressSummary}
                      </p>
                    </div>
                  </div>

                  {/* Footer Actions & Rules */}
                  <div className="mt-5 border-t border-slate-800/80 pt-3.5">
                    <div className="flex flex-wrap items-center justify-between gap-3">
                      <button
                        type="button"
                        onClick={() => toggleRules(offer.id)}
                        aria-expanded={rulesOpen}
                        className="inline-flex min-h-[36px] cursor-pointer items-center gap-1.5 text-xs font-medium text-slate-400 transition hover:text-[#F5B942]"
                      >
                        <span>Eligibility &amp; Snapshot Rules</span>
                        <ChevronDown
                          className={`h-3.5 w-3.5 transition-transform ${
                            rulesOpen ? 'rotate-180 text-[#F5B942]' : ''
                          }`}
                        />
                      </button>

                      <div className="flex items-center gap-2">
                        {offer.linkedReelId && (
                          <button
                            type="button"
                            onClick={() => onWatchReel(offer.linkedReelId!)}
                            title="Watch campaign reel"
                            className="btn-vault-darkglass flex h-9 w-9 cursor-pointer items-center justify-center rounded-xl text-[#38D4FF]"
                            aria-label={`Watch reel for ${offer.title}`}
                          >
                            <Film className="h-4 w-4" />
                          </button>
                        )}

                        {offer.status === 'claimed' ? (
                          <span className="inline-flex min-h-[38px] items-center gap-1.5 rounded-xl border border-[#10B981]/40 bg-[#10B981]/12 px-3.5 py-2 text-xs font-bold text-[#10B981]">
                            <CheckCircle2 className="h-3.5 w-3.5" />
                            <span>Claimed</span>
                          </span>
                        ) : isClaimable ? (
                          <GoldVaultButton
                            size="sm"
                            onClick={() => onClaimOffer(offer.id)}
                          >
                            <Sparkles className="h-3.5 w-3.5" />
                            <span>Claim Offer</span>
                          </GoldVaultButton>
                        ) : (
                          <DarkGlassButton
                            size="sm"
                            onClick={() => onBoostAction(offer)}
                          >
                            <span>Unlock Tier</span>
                            <ArrowRight className="h-3.5 w-3.5 text-[#F5B942]" />
                          </DarkGlassButton>
                        )}
                      </div>
                    </div>

                    <AnimatePresence initial={false}>
                      {rulesOpen && (
                        <motion.div
                          initial={{ opacity: 0, height: 0 }}
                          animate={{ opacity: 1, height: 'auto' }}
                          exit={{ opacity: 0, height: 0 }}
                          transition={{ duration: 0.2 }}
                          className="overflow-hidden"
                        >
                          <div className="mt-3 space-y-2 rounded-xl border border-[#38D4FF]/18 bg-[#050C1B]/90 p-3 text-[11px] leading-relaxed text-slate-300">
                            <p>
                              <strong className="font-mono-num text-[#38D4FF]">
                                Snapshot Rule:{' '}
                              </strong>
                              {offer.snapshotRule}
                            </p>
                            <p>
                              <strong className="font-mono-num text-[#F5B942]">
                                Settlement:{' '}
                              </strong>
                              {offer.settlementNote}
                            </p>
                          </div>
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </div>
                </TiltCard>
              </div>
            );
          })}
        </section>
      ) : (
        <TiltCard variant="sapphire" enableTilt={false} className="p-8 text-center">
          <p className="vault-gold-title">NO MATCHING CAMPAIGNS</p>
          <p className="mt-2 text-sm text-slate-300">
            No campaigns currently sit in this status filter. Switch back to view all live privileges.
          </p>
          <div className="mt-4 flex justify-center">
            <DarkGlassButton size="sm" onClick={() => setFilter('all')}>
              Show All Campaigns
            </DarkGlassButton>
          </div>
        </TiltCard>
      )}
    </div>
  );
}
