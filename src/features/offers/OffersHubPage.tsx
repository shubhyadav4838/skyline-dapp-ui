import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { CheckCircle2, Film, Gift } from 'lucide-react';
import { formatUsd } from '../../data/dashboardMock';
import { OffersShell } from './components/OffersShell';
import { OffersTab } from './components/OffersTab';
import { ReelsTab } from './components/ReelsTab';
import {
  OFFERS_MEMBER_PROFILE,
  createCarouselBanners,
  createInitialOffers,
  createInitialReels,
} from './data/mockOffersData';
import type { OfferItem, OffersNavKey, OffersTabKey } from './types';

interface OffersHubPageProps {
  onNavigate?: (key: OffersNavKey) => void;
  initialTab?: OffersTabKey;
}

export default function OffersHubPage({
  onNavigate,
  initialTab = 'reels',
}: OffersHubPageProps) {
  const [activeTab, setActiveTab] = useState<OffersTabKey>(initialTab);
  const [offers, setOffers] = useState<OfferItem[]>(() => createInitialOffers());
  const [banners] = useState(() => createCarouselBanners());
  const [reels] = useState(() => createInitialReels());
  const [highlightedOfferId, setHighlightedOfferId] = useState<string | null>(null);
  const [selectedReelId, setSelectedReelId] = useState<string | null>(null);
  const [claimBurstId, setClaimBurstId] = useState(0);
  const [claimTickKey, setClaimTickKey] = useState(0);
  const [toast, setToast] = useState<string | null>(null);

  useEffect(() => {
    setActiveTab(initialTab);
  }, [initialTab]);

  // Live 1-second expiry countdown across active/in-progress offers
  useEffect(() => {
    const id = window.setInterval(() => {
      setOffers((prev) =>
        prev.map((item) =>
          item.status === 'claimed'
            ? item
            : { ...item, expiresInSeconds: Math.max(0, item.expiresInSeconds - 1) }
        )
      );
    }, 1000);
    return () => window.clearInterval(id);
  }, []);

  useEffect(() => {
    if (!toast) return;
    const id = window.setTimeout(() => setToast(null), 2800);
    return () => window.clearTimeout(id);
  }, [toast]);

  const showToast = (msg: string) => setToast(msg);

  const handleNav = (key: OffersNavKey) => {
    if (key === 'Offers') return;
    if (onNavigate) {
      onNavigate(key);
      return;
    }
    showToast(`${key} navigation active inside the SKYLINE member shell`);
  };

  const handleClaimOffer = (offerId: string) => {
    const target = offers.find((o) => o.id === offerId);
    if (!target || target.status === 'claimed') return;

    setOffers((prev) =>
      prev.map((item) =>
        item.id === offerId
          ? {
              ...item,
              status: 'claimed',
              tierLabel: 'Settled • Credited to Main Wallet',
              claimedAt: 'Just now',
            }
          : item
      )
    );
    setClaimBurstId((b) => b + 1);
    setClaimTickKey((k) => k + 1);
    showToast(`Claimed ${formatUsd(target.rewardUsd)} (${target.title}) into Main Wallet!`);
  };

  const handleWatchReel = (reelId: string) => {
    setSelectedReelId(reelId);
    setActiveTab('reels');
  };

  const handleOpenLinkedOffer = (offerId: string) => {
    setActiveTab('offers');
    setHighlightedOfferId(offerId);
    window.setTimeout(() => {
      document.getElementById(offerId)?.scrollIntoView({
        behavior: 'smooth',
        block: 'center',
      });
    }, 120);
    window.setTimeout(() => {
      setHighlightedOfferId((curr) => (curr === offerId ? null : curr));
    }, 2600);
  };

  const handleBoostAction = (offer: OfferItem) => {
    if (offer.progressUnit === 'referrals' && onNavigate) {
      onNavigate('Team');
      return;
    }
    if (offer.progressUnit === 'usd' && onNavigate) {
      onNavigate('Activations');
      return;
    }
    showToast(`Complete ${offer.progressSummary} to unlock ${offer.rewardLabel}`);
  };

  const claimableCount = offers.filter(
    (o) => o.status === 'active' || o.status === 'expiring'
  ).length;

  return (
    <OffersShell
      member={OFFERS_MEMBER_PROFILE}
      onNavigate={handleNav}
      onSignOut={() => showToast('Sign out intercepted in SKYLINE preview mode')}
    >
      {/* Page Header & Reels-First Segmented Switcher */}
      <section className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
        <div>
          <p className="vault-gold-title text-[10px]">
            TREASURY BRIEFINGS &amp; CAMPAIGNS / EPOCH 48
          </p>
          <h1 className="mt-1 text-2xl font-bold tracking-tight text-white sm:text-[34px]">
            Reels &amp; Offers Hub
          </h1>
          <p className="mt-1 text-xs text-slate-400 sm:text-sm">
            Watch 9:16 SKYLINE vault briefings, share your link, and claim tiered bonus offers.
          </p>
        </div>

        {/* Segmented Toggle: Reels Feed (Default) vs Offers & Promos */}
        <div
          role="tablist"
          aria-label="Reels and Offers views"
          className="flex w-full min-w-0 items-center gap-1 rounded-2xl border border-[#F5B942]/28 bg-[#071123]/90 p-1 shadow-[inset_0_1px_0_rgba(255,255,255,0.12),0_10px_26px_-10px_rgba(0,0,0,0.85)] sm:inline-flex sm:w-auto"
        >
          <button
            type="button"
            role="tab"
            aria-selected={activeTab === 'reels'}
            onClick={() => setActiveTab('reels')}
            className={`flex min-h-[42px] min-w-0 flex-1 cursor-pointer items-center justify-center gap-1.5 rounded-xl px-2.5 py-2 text-xs font-bold whitespace-nowrap transition sm:flex-initial sm:gap-2 sm:px-4 sm:text-sm ${
              activeTab === 'reels'
                ? 'bg-gradient-to-b from-[#F5B942] to-[#D4942A] text-[#0B0E14] shadow-[inset_0_1px_0_rgba(255,255,255,0.55),0_6px_18px_-4px_rgba(245,185,66,0.5)]'
                : 'text-slate-300 hover:bg-white/[0.04] hover:text-white'
            }`}
          >
            <Film className="h-3.5 w-3.5 shrink-0 sm:h-4 sm:w-4" />
            <span>Reels Feed</span>
            <span
              className={`shrink-0 rounded-full px-1.5 py-0.5 font-mono-num text-[10px] font-extrabold ${
                activeTab === 'reels'
                  ? 'bg-[#0B0E14]/18 text-[#0B0E14]'
                  : 'bg-[#38D4FF]/18 text-[#38D4FF]'
              }`}
            >
              {reels.length}
            </span>
          </button>

          <button
            type="button"
            role="tab"
            aria-selected={activeTab === 'offers'}
            onClick={() => setActiveTab('offers')}
            className={`flex min-h-[42px] min-w-0 flex-1 cursor-pointer items-center justify-center gap-1.5 rounded-xl px-2.5 py-2 text-xs font-bold whitespace-nowrap transition sm:flex-initial sm:gap-2 sm:px-4 sm:text-sm ${
              activeTab === 'offers'
                ? 'bg-gradient-to-b from-[#F5B942] to-[#D4942A] text-[#0B0E14] shadow-[inset_0_1px_0_rgba(255,255,255,0.55),0_6px_18px_-4px_rgba(245,185,66,0.5)]'
                : 'text-slate-300 hover:bg-white/[0.04] hover:text-white'
            }`}
          >
            <Gift className="h-3.5 w-3.5 shrink-0 sm:h-4 sm:w-4" />
            <span>Offers &amp; Promos</span>
            {claimableCount > 0 && (
              <span
                className={`shrink-0 rounded-full px-1.5 py-0.5 font-mono-num text-[10px] font-extrabold ${
                  activeTab === 'offers'
                    ? 'bg-[#0B0E14]/18 text-[#0B0E14]'
                    : 'bg-[#F5B942]/20 text-[#F5B942]'
                }`}
              >
                {claimableCount}
              </span>
            )}
          </button>
        </div>
      </section>

      {/* Active Mode Content */}
      <motion.div
        key={activeTab}
        initial={{ opacity: 0, y: 4 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.14 }}
        className="min-w-0"
      >
        {activeTab === 'reels' ? (
          <ReelsTab
            reels={reels}
            offers={offers}
            member={OFFERS_MEMBER_PROFILE}
            initialReelId={selectedReelId}
            claimBurstId={claimBurstId}
            onClaimOffer={handleClaimOffer}
            onOpenLinkedOffer={handleOpenLinkedOffer}
            onNotify={showToast}
          />
        ) : (
          <OffersTab
            offers={offers}
            banners={banners}
            highlightedOfferId={highlightedOfferId}
            claimBurstId={claimBurstId}
            claimTickKey={claimTickKey}
            onClaimOffer={handleClaimOffer}
            onWatchReel={handleWatchReel}
            onBoostAction={handleBoostAction}
            onFocusOffer={handleOpenLinkedOffer}
          />
        )}
      </motion.div>

      {/* Frosted Glass Toast Notification */}
      <AnimatePresence>
        {toast && (
          <motion.div
            initial={{ opacity: 0, y: 20, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 12, scale: 0.96 }}
            role="status"
            aria-live="polite"
            className="fixed right-4 bottom-5 left-4 z-50 mx-auto flex max-w-md items-center gap-2.5 rounded-2xl border border-[#F5B942]/45 bg-[#071429]/95 px-4 py-3 text-xs font-medium text-white shadow-[0_18px_40px_-8px_rgba(0,0,0,0.9),0_0_24px_-6px_rgba(245,185,66,0.35)] backdrop-blur-xl sm:right-6 sm:left-auto"
          >
            <CheckCircle2 className="h-4 w-4 shrink-0 text-[#10B981]" />
            <span>{toast}</span>
          </motion.div>
        )}
      </AnimatePresence>
    </OffersShell>
  );
}
